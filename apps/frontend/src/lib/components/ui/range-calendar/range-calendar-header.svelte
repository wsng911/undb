<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = RangeCalendarPrimitive.HeaderProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<RangeCalendarPrimitive.Header
  class={cn("relative flex w-full items-center justify-between pt-1", class名称)}
  {...$$restProps}
>
  <slot />
</RangeCalendarPrimitive.Header>
