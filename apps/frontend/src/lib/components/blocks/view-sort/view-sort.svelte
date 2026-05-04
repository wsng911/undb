<script lang="ts">
  import * as Popover from "$lib/components/ui/popover/index.js"
  import { Button } from "$lib/components/ui/button/index.js"
  import Badge from "$lib/components/ui/badge/badge.svelte"
  import { ArrowUpDownIcon, GripVerticalIcon, Trash2Icon, PlusIcon, 排序AscIcon, LoaderCircleIcon } from "lucide-svelte"
  import { cn } from "$lib/utils"
  import { 排序ableList } from "@jhubbardsf/svelte-sortablejs"
  import type { Readable } from "svelte/store"
  import { getTable } from "$lib/store/table.store"
  import { type IView排序, isField排序able } from "@undb/table"
  import FieldPicker from "../field-picker/field-picker.svelte"
  import { createMutation, useQueryClient } from "@tanstack/svelte-query"
  import { invalidate } from "$app/navigation"
  import { isNumber } from "radash"
  import { onMount } from "svelte"
  import autoAnimate from "@formkit/auto-animate"
  import { hasPermission } from "$lib/store/space-member.store"
  import { LL } from "@undb/i18n/client"
  import 排序Picker from "./sort-picker.svelte"
  import { getDataService } from "$lib/store/data-service.store"

  export let readonly = false
  export let viewId: Readable<string | undefined>

  const table = getTable()
  $: view = $table.views.getViewById($viewId)
  $: sort = view.sort.into(undefined)
  $: fields = $table.getOrdered字段()

  $: count = sort?.count ?? 0

  let value: IView排序 = sort?.value ?? []
  onMount(() => {
    if (!value.length && sort?.value.length) {
      value = sort.value
    }
  })
  $: selectedFieldIds = value.reduce((acc, item) => acc.add(item.fieldId), new Set<string>())
  $: available字段 = fields.filter((f) => !selectedFieldIds.has(f.id.value))
  $: disabled = available字段.length === 0

  let open = false

  const dataService = getDataService()

  function add排序() {
    if (disabled) {
      return
    }
    value = [...value, { fieldId: available字段[0].id.value, direction: "asc" }]
  }

  const client = useQueryClient()
  const setView排序Mutation = createMutation({
    mutationKey: ["table", $table.id.value, "set排序"],
    mutationFn: dataService.table.view.set排序,
    async onSettled() {
      await invalidate(`undb:table:${$table.id.value}`)
      await client.invalidateQueries({ queryKey: ["records", $table.id.value] })
      open = false
    },
  })

  function submit() {
    $setView排序Mutation.mutate({
      tableId: $table.id.value,
      viewId: $viewId,
      sort: value,
    })
  }

  function remove排序(fieldId: string): void {
    value = value.filter((item) => item.fieldId !== fieldId)
  }

  function swap排序(oldIndex: number, newIndex: number) {
    if (value) {
      const filters = [...value]
      const [removed] = filters.splice(oldIndex, 1)
      filters.splice(newIndex, 0, removed)
      value = [...filters]
    }
  }
</script>

<Popover.Root bind:open portal="body">
  <Popover.Trigger asChild let:builder>
    <Button
      variant={count || open ? "secondary" : "ghost"}
      builders={[builder]}
      size="sm"
      disabled={!readonly && !$hasPermission("table:update") && (!sort || sort.isEmpty)}
      {...$$restProps}
    >
      <ArrowUpDownIcon class="mr-2 h-4 w-4" />
      {$LL.table.common.sorts.sort()}
      {#if count}
        <Badge variant="secondary" class="ml-2 rounded-full">{count}</Badge>
      {/if}
    </Button>
  </Popover.Trigger>
  <Popover.Content class="w-[400px] p-0 shadow-2xl" align="start">
    <div use:autoAnimate class="h-full w-full">
      {#if value?.length}
        <div class="space-y-2 border-b px-4 py-2">
          <div class="text-muted-foreground text-xs">{$LL.table.common.sorts.sort()}</div>
          <排序ableList
            class={cn("space-y-1.5")}
            animation={200}
            disabled={$setView排序Mutation.isPending}
            onEnd={(event) => {
              if (isNumber(event.oldIndex) && isNumber(event.newIndex)) {
                swap排序(event.oldIndex, event.newIndex)
              }
            }}
          >
            {#each value as item, i (item.fieldId)}
              <div class="grid w-full grid-cols-12 items-center gap-2">
                <div class="col-span-10 grid grid-cols-8">
                  <FieldPicker
                    filter={(field) => !selectedFieldIds.has(field.value) && isField排序able(field.type)}
                    value={item.fieldId}
                    onValueChange={(field) => {
                      if (field) {
                        item.fieldId = field
                      }
                    }}
                    class="col-span-5 rounded-r-none border-r-0"
                    disabled={$setView排序Mutation.isPending || readonly}
                  />

                  <排序Picker bind:value={item.direction} class="col-span-3" disabled={readonly} />
                </div>
                <div class="text-muted-foreground col-span-2 flex justify-end gap-2">
                  {#if $hasPermission("table:update") && !readonly}
                    <button disabled={$setView排序Mutation.isPending} on:click={() => remove排序(item.fieldId)}>
                      <Trash2Icon class="h-3 w-3" />
                    </button>
                    <button
                      disabled={$setView排序Mutation.isPending || readonly}
                      class=".handler"
                      on:click={() => remove排序(item.fieldId)}
                    >
                      <GripVerticalIcon class="h-3 w-3" />
                    </button>
                  {/if}
                </div>
              </div>
            {/each}
          </排序ableList>
        </div>
      {:else if readonly}
        <div class="flex flex-col items-center gap-3 px-4 py-6 text-center">
          <排序AscIcon class="text-primary h-7 w-7" />
          <h3 class="text-muted-foreground text-sm font-semibold tracking-tight">
            {$LL.table.common.sorts.empty()}
          </h3>
        </div>
      {/if}
      {#if !readonly}
        <div class="flex w-full items-center justify-between px-4 py-3">
          {#if $hasPermission("table:update")}
            <Button disabled={$setView排序Mutation.isPending || disabled} variant="ghost" size="sm" on:click={add排序}>
              <PlusIcon class="mr-2 h-3 w-3" />
              {$LL.table.common.sorts.add()}
            </Button>
            <Button disabled={$setView排序Mutation.isPending} variant="outline" size="sm" on:click={submit}>
              {#if $setView排序Mutation.isPending}
                <LoaderCircleIcon class="mr-2 h-3 w-3 animate-spin" />
              {/if}
              {$LL.table.common.submit()}
            </Button>
          {/if}
        </div>
      {/if}
    </div>
  </Popover.Content>
</Popover.Root>
