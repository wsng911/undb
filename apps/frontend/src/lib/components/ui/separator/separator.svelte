<script lang="ts">
  import { Separator as SeparatorPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = SeparatorPrimitive.Props

  let class名称: $$Props["class"] = undefined
  export let orientation: $$Props["orientation"] = "horizontal"
  export let decorative: $$Props["decorative"] = undefined
  export { class名称 as class }
</script>

<SeparatorPrimitive.Root
  class={cn("bg-border shrink-0", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", class名称)}
  {orientation}
  {decorative}
  {...$$restProps}
/>
