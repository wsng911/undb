<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = RangeCalendarPrimitive.HeadingProps

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<RangeCalendarPrimitive.Heading let:headingValue class={cn("text-sm font-medium", class名称)} {...$$restProps}>
  <slot {headingValue}>
    {headingValue}
  </slot>
</RangeCalendarPrimitive.Heading>
