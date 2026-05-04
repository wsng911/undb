<script lang="ts">
  import { Dialog as DialogPrimitive } from "bits-ui"
  import Cross2 from "svelte-radix/Cross2.svelte"
  import * as Dialog from "./index.js"
  import { cn, flyAndScale } from "$lib/utils.js"

  type $$Props = DialogPrimitive.ContentProps & {
    hide关闭Button?: boolean
  }

  let class名称: $$Props["class"] = undefined
  export let transition: $$Props["transition"] = flyAndScale
  export let transitionConfig: $$Props["transitionConfig"] = {
    duration: 200,
  }
  export let hide关闭Button = false
  export { class名称 as class }
</script>

<Dialog.Portal>
  <Dialog.Overlay />
  <DialogPrimitive.Content
    {transition}
    {transitionConfig}
    class={cn(
      "bg-background fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border p-6 shadow-lg sm:rounded-lg md:w-full",
      class名称,
    )}
    {...$$restProps}
  >
    <slot />
    {#if !hide关闭Button}
      <DialogPrimitive.关闭
        class="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none"
      >
        <Cross2 class="h-4 w-4" />
        <span class="sr-only">关闭</span>
      </DialogPrimitive.关闭>
    {/if}
  </DialogPrimitive.Content>
</Dialog.Portal>
