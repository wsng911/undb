<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = RangeCalendarPrimitive.GridRowProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<RangeCalendarPrimitive.GridRow class={cn("flex", class名称)} {...$$restProps}>
  <slot />
</RangeCalendarPrimitive.GridRow>
