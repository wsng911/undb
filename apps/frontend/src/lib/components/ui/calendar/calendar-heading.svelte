<script lang="ts">
  import { Calendar as CalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = CalendarPrimitive.HeadingProps

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CalendarPrimitive.Heading let:headingValue class={cn("text-sm font-medium", class名称)} {...$$restProps}>
  <slot {headingValue}>
    {headingValue}
  </slot>
</CalendarPrimitive.Heading>
