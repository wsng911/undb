<script lang="ts">
  import { Calendar as CalendarPrimitive } from "bits-ui"
  import ChevronRight from "svelte-radix/ChevronRight.svelte"
  import { buttonVariants } from "$lib/components/ui/button/index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = CalendarPrimitive.NextButtonProps
  type $$Events = CalendarPrimitive.NextButtonEvents

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<CalendarPrimitive.NextButton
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
    <ChevronRight class="h-4 w-4" />
  </slot>
</CalendarPrimitive.NextButton>
