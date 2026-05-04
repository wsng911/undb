<script lang="ts">
  import { Calendar as CalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = CalendarPrimitive.HeaderProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<CalendarPrimitive.Header
  class={cn("relative flex w-full items-center justify-between pt-1", class名称)}
  {...$$restProps}
>
  <slot />
</CalendarPrimitive.Header>
