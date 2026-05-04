<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui"
  import ChevronLeft from "svelte-radix/ChevronLeft.svelte"
  import { buttonVariants } from "$lib/components/ui/button/index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = RangeCalendarPrimitive.PrevButtonProps
  type $$Events = RangeCalendarPrimitive.PrevButtonEvents

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<RangeCalendarPrimitive.PrevButton
  on:click
  class={cn(
    buttonVariants({ variant: "outline" }),
    "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
    class名称,
  )}
  {...$$restProps}
  let:builder
>
  <slot {builder}>
    <ChevronLeft class="h-4 w-4" />
  </slot>
</RangeCalendarPrimitive.PrevButton>
