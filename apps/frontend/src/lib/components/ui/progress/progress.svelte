<script lang="ts">
  import { Progress as ProgressPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = ProgressPrimitive.Props

  let class名称: $$Props["class"] = undefined
  export let max: $$Props["max"] = 100
  export let value: $$Props["value"] = undefined
  export { class名称 as class }
</script>

<ProgressPrimitive.Root
  class={cn("bg-primary/20 relative h-2 w-full overflow-hidden rounded-full", class名称)}
  {...$$restProps}
>
  <div
    class="bg-primary h-full w-full flex-1 transition-all"
    style={`transform: translateX(-${100 - (100 * (value ?? 0)) / (max ?? 1)}%)`}
  ></div>
</ProgressPrimitive.Root>
