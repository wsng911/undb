<script lang="ts">
  import { Command as CommandPrimitive } from "cmdk-sv"
  import { cn } from "$lib/utils.js"

  type $$Props = CommandPrimitive.CommandProps

  export let value: $$Props["value"] = undefined

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CommandPrimitive.Root
  class={cn("bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md", class名称)}
  bind:value
  {...$$restProps}
>
  <slot />
</CommandPrimitive.Root>
