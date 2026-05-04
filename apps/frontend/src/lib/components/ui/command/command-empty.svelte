<script lang="ts">
  import { Command as CommandPrimitive } from "cmdk-sv"
  import { cn } from "$lib/utils.js"

  type $$Props = CommandPrimitive.EmptyProps
  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CommandPrimitive.Empty class={cn("py-6 text-center text-sm", class名称)} {...$$restProps}>
  <slot />
</CommandPrimitive.Empty>
