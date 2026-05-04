<script lang="ts">
  import { Calendar as CalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = CalendarPrimitive.GridBodyProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<CalendarPrimitive.GridBody class={cn(class名称)} {...$$restProps}>
  <slot />
</CalendarPrimitive.GridBody>
