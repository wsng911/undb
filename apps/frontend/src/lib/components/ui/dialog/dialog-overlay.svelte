<script lang="ts">
  import { Dialog as DialogPrimitive } from "bits-ui"
  import { fade } from "svelte/transition"
  import { cn } from "$lib/utils.js"

  type $$Props = DialogPrimitive.OverlayProps

  let class名称: $$Props["class"] = undefined
  export let transition: $$Props["transition"] = fade
  export let transitionConfig: $$Props["transitionConfig"] = {
    duration: 150,
  }
  export { class名称 as class }
</script>

<DialogPrimitive.Overlay
  {transition}
  {transitionConfig}
  class={cn("bg-background/80 fixed inset-0 z-50 backdrop-blur-sm ", class名称)}
  {...$$restProps}
/>
