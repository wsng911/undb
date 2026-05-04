<script lang="ts">
  import type { HTMLAnchorAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAnchorAttributes & {
    el?: HTMLAnchorElement
    asChild?: boolean
  }

  export let href: $$Props["href"] = undefined
  export let el: $$Props["el"] = undefined
  export let asChild: $$Props["asChild"] = false
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }

  let attrs: Record<string, unknown>

  $: attrs = {
    class: cn("transition-colors hover:text-foreground", class名称),
    href,
    ...$$restProps,
  }
</script>

{#if asChild}
  <slot {attrs} />
{:else}
  <a bind:this={el} {...attrs} {href}>
    <slot {attrs} />
  </a>
{/if}
