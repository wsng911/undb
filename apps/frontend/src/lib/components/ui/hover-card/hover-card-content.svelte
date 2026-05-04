<script lang="ts">
  import { LinkPreview as HoverCardPrimitive } from "bits-ui"
  import { cn, flyAndScale } from "$lib/utils.js"

  type $$Props = HoverCardPrimitive.ContentProps

  let class名称: $$Props["class"] = undefined
  export let align: $$Props["align"] = "center"
  export let sideOffset: $$Props["sideOffset"] = 4
  export let transition: $$Props["transition"] = flyAndScale
  export let transitionConfig: $$Props["transitionConfig"] = undefined
  export { class名称 as class }
</script>

<HoverCardPrimitive.Content
  {transition}
  {transitionConfig}
  {sideOffset}
  {align}
  class={cn("bg-popover text-popover-foreground z-50 w-64 rounded-md border p-4 shadow-md outline-none", class名称)}
  {...$$restProps}
>
  <slot />
</HoverCardPrimitive.Content>
