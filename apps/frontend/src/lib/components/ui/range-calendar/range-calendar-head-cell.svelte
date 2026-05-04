<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = RangeCalendarPrimitive.HeadCellProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<RangeCalendarPrimitive.HeadCell
  class={cn("text-muted-foreground w-8 rounded-md text-[0.8rem] font-normal", class名称)}
  {...$$restProps}
>
  <slot />
</RangeCalendarPrimitive.HeadCell>
