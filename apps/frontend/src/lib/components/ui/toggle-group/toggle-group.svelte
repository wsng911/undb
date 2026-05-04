<script lang="ts">
  import type { VariantProps } from "tailwind-variants"
  import { Toggle分组 as Toggle分组Primitive } from "bits-ui"
  import { setToggle分组Ctx } from "./index.js"
  import type { toggleVariants } from "$lib/components/ui/toggle/index.js"
  import { cn } from "$lib/utils.js"

  type T = $$Generic<"single" | "multiple">
  type $$Props = Toggle分组Primitive.Props<T> & VariantProps<typeof toggleVariants>

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
  export let variant: $$Props["variant"] = "default"
  export let size: $$Props["size"] = "default"
  export let value: $$Props["value"] = undefined

  setToggle分组Ctx({
    variant,
    size,
  })
</script>

<Toggle分组Primitive.Root
  class={cn("flex items-center justify-center gap-1", class名称)}
  bind:value
  {...$$restProps}
  let:builder
>
  <slot {builder} />
</Toggle分组Primitive.Root>
