<template>
  <div class="folder-tree">
    <ul class="tree-root">
      <li v-for="node in tree" :key="node.id">
        <FolderNode :node="node" @select="$emit('select', $event)" />
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import FolderNode from './FolderNode.vue';

export default defineComponent({
  name: 'FolderTree',
  components: { FolderNode },
  props: {
    tree: {
      type: Array as PropType<any[]>,
      required: true
    }
  }
});
</script>

<style scoped>
.folder-tree {
  font-family: sans-serif;
  font-size: 14px;
}
.tree-root {
  padding-left: 8px;
  list-style: none;
}
</style>


<!-- FolderNode.vue -->
<template>
  <div class="folder-node">
    <div class="folder-label" @click="select">
      <span class="arrow" @click.stop="toggle">
        {{ hasChildren ? (open ? '▾' : '▸') : '' }}
      </span>
      <span class="name">{{ node.name }}</span>
    </div>

    <div v-if="open && hasChildren" class="children">
      <ul class="child-list">
        <li v-for="c in node.children" :key="c.id">
          <FolderNode :node="c" @select="$emit('select', $event)" />
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';

export default defineComponent({
  name: 'FolderNode',
  props: {
    node: { type: Object as PropType<any>, required: true }
  },
  data() {
    return {
      open: true
    };
  },
  computed: {
    hasChildren(): boolean {
      return this.node.children && this.node.children.length > 0;
    }
  },
  methods: {
    toggle() {
      if (this.hasChildren) this.open = !this.open;
    },
    select() {
      this.$emit('select', this.node.id);
    }
  }
});
</script>

<style scoped>
.folder-node {
  padding: 4px 0;
}
.folder-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.arrow {
  width: 16px;
  text-align: center;
  user-select: none;
}
.children {
  padding-left: 12px;
}
.child-list {
  list-style: none;
  padding-left: 0;
  margin: 0;
}
</style>