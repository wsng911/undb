<script lang="ts">
  import { Radio分组 as Radio分组Primitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = Radio分组Primitive.Props

  let class名称: $$Props["class"] = undefined
  export let value: $$Props["value"] = undefined
  export { class名称 as class }
</script>

<Radio分组Primitive.Root bind:value class={cn("grid gap-2", class名称)} {...$$restProps}>
  <slot />
</Radio分组Primitive.Root>
