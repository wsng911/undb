<script lang="ts">
  import { Calendar as CalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = CalendarPrimitive.GridProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<CalendarPrimitive.Grid class={cn("w-full border-collapse space-y-1", class名称)} {...$$restProps}>
  <slot />
</CalendarPrimitive.Grid>
