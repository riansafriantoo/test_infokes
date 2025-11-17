<template>
    <div class="folder-list">
    <div v-if="!folderId" class="hint">Select a folder to see its contents.</div>
        <div v-else>
            <h3>Subfolders</h3>
            <ul>
                <li v-for="c in children" :key="c.id">{{ c.name }}</li>
            </ul>
                <h3>Files</h3>
            <ul>
                <li v-for="f in files" :key="f.id">{{ f.name }} — {{ f.size }} bytes</li>
            </ul>
        </div>
    </div>
</template>


<script setup lang="ts">
import { PropType } from 'vue';


defineProps({
    folderId: {
        type: Number as PropType<number | null>,
        required: false
    },
    children: {
        type: Array as PropType<any[]>,
        default: () => []
    },
    files: {
        type: Array as PropType<any[]>,
        default: () => []
    }
});
</script>


<style scoped>
    .folder-list {
        font-family: sans-serif;
        font-size: 14px;
    }
    .hint {
        opacity: 0.7;
    }
</style>