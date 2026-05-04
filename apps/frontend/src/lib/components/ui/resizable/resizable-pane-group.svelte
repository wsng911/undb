<script lang="ts">
  import * as ResizablePrimitive from "paneforge"
  import { cn } from "$lib/utils.js"

  type $$Props = ResizablePrimitive.Pane分组Props

  let class名称: $$Props["class"] = undefined
  export let direction: $$Props["direction"]
  export let pane分组: $$Props["pane分组"] = undefined
  export let el: $$Props["el"] = undefined
  export { class名称 as class }
</script>

<ResizablePrimitive.Pane分组
  bind:el
  bind:pane分组
  {direction}
  class={cn("flex h-full w-full data-[direction=vertical]:flex-col", class名称)}
  {...$$restProps}
>
  <slot />
</ResizablePrimitive.Pane分组>
