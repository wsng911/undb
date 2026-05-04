<script lang="ts">
  import { Button } from "$lib/components/ui/button"
  import { Switch } from "$lib/components/ui/switch"
  import { Label } from "$lib/components/ui/label"
  import { getTable } from "$lib/store/table.store"
  import { trpc } from "$lib/trpc/client"
  import { createMutation } from "@tanstack/svelte-query"
  import { CopyIcon, 分享Icon, CopyCheckIcon, ExternalLinkIcon, QrCodeIcon } from "lucide-svelte"
  import * as Popover from "$lib/components/ui/popover"
  import { shareStore } from "$lib/store/share.store.svelte"
  import { invalidate } from "$app/navigation"
  import { Input } from "$lib/components/ui/input"
  import { getIframe, get分享Url, type I分享Target } from "@undb/share"
  import { copyToClipboard } from "@svelte-put/copy"
  import { toast } from "svelte-sonner"
  import { cn } from "$lib/utils"
  import { hasPermission } from "$lib/store/space-member.store"
  import Textarea from "$lib/components/ui/textarea/textarea.svelte"
  import { match } from "ts-pattern"
  // @ts-ignore
  import QrCode from "svelte-qrcode"
  import * as HoverCard from "$lib/components/ui/hover-card"
  import { LL } from "@undb/i18n/client"

  export let type: I分享Target["type"]
  export let id: I分享Target["id"]

  export let onSuccess: () => void = () => {}

  const enable分享Mutation = createMutation({
    mutationKey: ["share", "enable", type, id],
    mutationFn: trpc.share.enable.mutate,
    async onSuccess(data, variables, context) {
      if ($t) {
        await invalidate(`undb:table:${$t.id.value}`)
      }
      onSuccess()
    },
    onError(error, variables, context) {
      toast.error(error.message)
    },
  })

  const enable分享 = async () => {
    $enable分享Mutation.mutate({
      target: {
        type,
        id,
      },
    })
  }

  const t = getTable()
  const disable分享Mutation = createMutation({
    mutationFn: trpc.share.disable.mutate,
    async onSuccess(data, variables, context) {
      if ($t) {
        await invalidate(`undb:table:${$t.id.value}`)
      }
      onSuccess()
    },
  })

  const disable分享 = async () => {
    $disable分享Mutation.mutate({
      target: {
        type,
        id,
      },
    })
  }

  $: share = $shareStore.get(id)
  $: enabled = share?.enabled
  let open = false

  $: url = share?.id ? get分享Url(type, window.location.origin, share.id) : ""
  let copied = false
  const copy = () => {
    copyToClipboard(url)
    copied = true
    setTimeout(() => {
      copied = false
    }, 2000)
    toast.success($LL.share.copied())
  }

  $: iframe = url ? getIframe(url) : undefined
  let iframeCopied = false
  const copyIFrame = () => {
    if (!iframe) return
    copyToClipboard(iframe)
    iframeCopied = true
    setTimeout(() => {
      iframeCopied = false
    }, 2000)
    toast.success($LL.share.copied())
  }

  $: permission = match(type)
    .with("table", () => $hasPermission("share:table"))
    .with("form", () => $hasPermission("share:form"))
    .with("base", () => $hasPermission("share:base"))
    .with("view", () => $hasPermission("share:view"))
    .with("dashboard", () => $hasPermission("share:dashboard"))
    .otherwise(() => false)

  let shareIdCopied = false
  const copy分享Id = async () => {
    if (!share?.id) return
    await copyToClipboard(share.id)
    shareIdCopied = true
    setTimeout(() => {
      shareIdCopied = false
    }, 2000)
    toast.success("Copied to clipboard")
  }
</script>

{#if permission}
  <Popover.Root bind:open>
    <Popover.Trigger asChild let:builder>
      <Button
        disabled={$enable分享Mutation.isPending || $disable分享Mutation.isPending}
        builders={[builder]}
        variant={open || enabled ? "secondary" : "ghost"}
        size="sm"
        {...$$restProps}
      >
        <分享Icon class="mr-1 h-4 w-4" />
        {$LL.share.button()}
      </Button>
    </Popover.Trigger>
    <Popover.Content class="w-[500px]">
      <div class={cn("-mx-4 flex items-center justify-between px-4", enabled && "pb-2")}>
        <h3 class="flex items-center text-sm font-semibold">
          <分享Icon class="mr-2 h-4 w-4" />
          {$LL.share.title()}
        </h3>
        <Label class="flex items-center gap-2">
          <Switch
            checked={enabled}
            onCheckedChange={(checked) => {
              if (checked) {
                enable分享()
              } else {
                disable分享()
              }
            }}
          />
        </Label>
      </div>

      {#if enabled && share?.id}
        <div class="-mx-4 space-y-2 border-t px-4 pt-2">
          <div class="space-y-2">
            <p class="text-xs font-semibold">{$LL.share.shareUrl()}</p>
            <div class="flex items-center gap-2">
              <Input
                value={url}
                readonly
                class="flex-1 cursor-pointer text-gray-600"
                on:click={(e) => {
                  copy()
                  e.target.select()
                }}
              />
              <a role="button" href={url} target="_blank">
                <ExternalLinkIcon class="h-4 w-4" />
              </a>
              <button type="button" on:click={copy}>
                {#if copied}
                  <CopyCheckIcon class="h-4 w-4" />
                {:else}
                  <CopyIcon class="h-4 w-4" />
                {/if}
              </button>

              <HoverCard.Root>
                <HoverCard.Trigger>
                  <QrCodeIcon class="h-4 w-4" />
                </HoverCard.Trigger>
                <HoverCard.Content>
                  <QrCode value={url} />
                </HoverCard.Content>
              </HoverCard.Root>
            </div>
          </div>

          {#if iframe}
            <div class="space-y-2">
              <p class="text-xs font-semibold">{$LL.share.iframeUrl()}</p>
              <div class="item-center flex gap-2">
                <Textarea
                  rows={4}
                  on:click={(e) => {
                    copyIFrame()
                    e.target.select()
                  }}
                  class="flex-1 cursor-pointer text-gray-600"
                  value={iframe}
                />
                <button type="button" on:click={copyIFrame}>
                  {#if iframeCopied}
                    <CopyCheckIcon class="h-4 w-4" />
                  {:else}
                    <CopyIcon class="h-4 w-4" />
                  {/if}
                </button>
              </div>
            </div>
          {/if}

          <div class="space-y-2">
            <p class="text-xs font-semibold">{$LL.share.shareId()}</p>
            <div class="flex items-center gap-2">
              <Input
                on:click={(e) => {
                  copy分享Id()
                  e.target.select()
                }}
                value={share?.id}
                readonly
                class="cursor-pointer text-gray-600"
              />
              <button
                type="button"
                on:click={(e) => {
                  copy分享Id()
                }}
              >
                {#if shareIdCopied}
                  <CopyCheckIcon class="h-4 w-4" />
                {:else}
                  <CopyIcon class="h-4 w-4" />
                {/if}
              </button>
            </div>
          </div>
        </div>
      {/if}
    </Popover.Content>
  </Popover.Root>
{/if}
