<script lang="ts">
  import { Tabs as TabsPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = TabsPrimitive.ListProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<TabsPrimitive.List
  class={cn("bg-muted text-muted-foreground inline-flex h-9 items-center justify-center rounded-lg p-1", class名称)}
  {...$$restProps}
>
  <slot />
</TabsPrimitive.List>
