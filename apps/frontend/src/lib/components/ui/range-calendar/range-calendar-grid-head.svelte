<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = RangeCalendarPrimitive.GridHeadProps

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<RangeCalendarPrimitive.GridHead class={cn(class名称)} {...$$restProps}>
  <slot />
</RangeCalendarPrimitive.GridHead>
