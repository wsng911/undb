<script lang="ts">
  import { AlertDialog as AlertDialogPrimitive } from "bits-ui"
  import * as AlertDialog from "./index.js"
  import { cn, flyAndScale } from "$lib/utils.js"

  type $$Props = AlertDialogPrimitive.ContentProps

  let class名称: $$Props["class"] = undefined
  export let transition: $$Props["transition"] = flyAndScale
  export let transitionConfig: $$Props["transitionConfig"] = undefined
  export { class名称 as class }
</script>

<AlertDialog.Portal>
  <AlertDialog.Overlay />
  <AlertDialogPrimitive.Content
    {transition}
    {transitionConfig}
    class={cn(
      "bg-background fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border p-6 shadow-lg  sm:rounded-lg md:w-full",
      class名称,
    )}
    {...$$restProps}
  >
    <slot />
  </AlertDialogPrimitive.Content>
</AlertDialog.Portal>
