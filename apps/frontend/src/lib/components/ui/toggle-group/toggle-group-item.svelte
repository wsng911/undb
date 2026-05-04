<script lang="ts">
  import { Toggle分组 as Toggle分组Primitive } from "bits-ui"
  import { type ToggleVariants, getToggle分组Ctx } from "./index.js"
  import { cn } from "$lib/utils.js"
  import { toggleVariants } from "$lib/components/ui/toggle/index.js"

  type $$Props = Toggle分组Primitive.ItemProps & ToggleVariants

  let class名称: string | undefined | null = undefined

  export { class名称 as class }
  export let variant: $$Props["variant"] = "default"
  export let size: $$Props["size"] = "default"
  export let value: $$Props["value"]

  const ctx = getToggle分组Ctx()
</script>

<Toggle分组Primitive.Item
  class={cn(
    toggleVariants({
      variant: ctx.variant || variant,
      size: ctx.size || size,
    }),
    class名称,
  )}
  {value}
  {...$$restProps}
>
  <slot />
</Toggle分组Primitive.Item>
