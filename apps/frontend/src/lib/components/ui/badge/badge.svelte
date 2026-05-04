<script lang="ts">
  import { type Variant, badgeVariants } from "./index.js"
  import { cn } from "$lib/utils.js"

  let class名称: string | undefined | null = undefined
  export let href: string | undefined = undefined
  export let variant: Variant = "default"
  export { class名称 as class }
</script>

<svelte:element this={href ? "a" : "span"} {href} class={cn(badgeVariants({ variant, class名称 }))} {...$$restProps}>
  <slot />
</svelte:element>
