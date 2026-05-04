<script lang="ts">
  import { Accordion as AccordionPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = AccordionPrimitive.ItemProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
  export let value: $$Props["value"]
</script>

<AccordionPrimitive.Item {value} class={cn("border-b", class名称)} {...$$restProps}>
  <slot />
</AccordionPrimitive.Item>
