<script lang="ts">
  import { Tabs as TabsPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = TabsPrimitive.ContentProps

  let class名称: $$Props["class"] = undefined
  export let value: $$Props["value"]
  export { class名称 as class }
</script>

<TabsPrimitive.Content
  class={cn(
    "ring-offset-background focus-visible:ring-ring mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    class名称,
  )}
  {value}
  {...$$restProps}
>
  <slot />
</TabsPrimitive.Content>
