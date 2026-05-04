<script lang="ts">
  import { Button } from "$lib/components/ui/button"
  import { Input } from "$lib/components/ui/input"
  import { cn } from "$lib/utils"
  import IdField from "../../field-value/id-field.svelte"

  let is编辑ing = false
  export let value: string | undefined
  export let disabled = false
</script>

{#if is编辑ing}
  <Input
    autofocus
    {disabled}
    bind:value
    on:blur={() => (is编辑ing = false)}
    on:change={() => (is编辑ing = false)}
    class={$$restProps.class}
  />
{:else}
  <Button
    variant="outline"
    size="sm"
    on:click={() => {
      is编辑ing = true
    }}
    {disabled}
    class={cn($$restProps.class, "justify-start")}
  >
    {#if value}
      <IdField {value} />
    {/if}
  </Button>
{/if}
