<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = RangeCalendarPrimitive.GridProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<RangeCalendarPrimitive.Grid class={cn("w-full border-collapse space-y-1", class名称)} {...$$restProps}>
  <slot />
</RangeCalendarPrimitive.Grid>
