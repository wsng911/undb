<script lang="ts">
  import { Pagination as PaginationPrimitive } from "bits-ui"
  import { type Props, buttonVariants } from "$lib/components/ui/button/index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = PaginationPrimitive.PageProps &
    Props & {
      isActive: boolean
    }

  type $$Events = PaginationPrimitive.PageEvents

  let class名称: $$Props["class"] = undefined
  export let page: $$Props["page"]
  export let size: $$Props["size"] = "icon"
  export let isActive: $$Props["isActive"] = false

  export { class名称 as class }
</script>

<PaginationPrimitive.Page
  bind:page
  class={cn(
    buttonVariants({
      variant: isActive ? "outline" : "ghost",
      size,
    }),
    class名称,
  )}
  {...$$restProps}
  on:click
>
  <slot>{page.value}</slot>
</PaginationPrimitive.Page>
