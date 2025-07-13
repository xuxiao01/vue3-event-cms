<script setup>
// 将 title 标题传参过来
defineProps({
  title: {
    required: true,
    type: String
  }
})
</script>

<template>
  <el-card class="page-container">
    <template #header>
      <div class="header">
        <span>{{ title }}</span>
        <div class="extra">
            <!-- 具名插槽更换 button 文字和样式 -->
            <slot name="extra"></slot>
          <!-- <el-button type="primary">添加分类</el-button> -->
        </div>
      </div>
    </template>
   <!-- 默认插槽插入内容 -->
    <slot></slot>
  </el-card>
</template>

<style lang="scss" scoped>
.page-container {
  min-height: 100%;
  box-sizing: border-box;
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>