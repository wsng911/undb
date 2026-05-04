<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"

  type $$Props = HTMLAttributes<HTMLElement> & {
    el?: HTMLElement
  }

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<nav class={class名称} bind:this={el} aria-label="breadcrumb" {...$$restProps}>
  <slot />
</nav>
