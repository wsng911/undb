<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLTableSectionElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
<thead class={cn("[&_tr]:border-b", class名称)} {...$$restProps} on:click on:keydown>
  <slot />
</thead>
