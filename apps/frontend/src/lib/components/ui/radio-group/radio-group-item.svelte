<script lang="ts">
  import { Radio分组 as Radio分组Primitive } from "bits-ui"
  import Check from "svelte-radix/Check.svelte"
  import { cn } from "$lib/utils.js"

  type $$Props = Radio分组Primitive.ItemProps & {
    value: string
  }
  type $$Events = Radio分组Primitive.ItemEvents

  let class名称: $$Props["class"] = undefined
  export let value: $$Props["value"]
  export { class名称 as class }
</script>

<Radio分组Primitive.Item
  {value}
  class={cn(
    "border-primary text-primary focus-visible:ring-ring aspect-square h-4 w-4 rounded-full border shadow focus:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50",
    class名称,
  )}
  {...$$restProps}
  on:click
>
  <div class="flex items-center justify-center">
    <Radio分组Primitive.ItemIndicator>
      <Check class="fill-primary h-3.5 w-3.5" />
    </Radio分组Primitive.ItemIndicator>
  </div>
</Radio分组Primitive.Item>
