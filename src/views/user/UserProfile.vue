<script setup>
import PageContainer from '@/components/PageContainer.vue';
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/modules/user';
import { userUpdateInfoService} from '@/api/user'


//使用仓库数据
//因为是使用仓库中数据的初始值(无需响应式)所以可以这么解构
const {
    user:{email,id,nickname,username},
    getUser
}=useUserStore()

// 表单数据
const formModel = ref({
  id,
  username,   // 登录名称（不可编辑）
  nickname,           // 用户昵称
  email              // 用户邮箱
})

// 表单校验规则
const formRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 10, message: '昵称长度必须在2-10个字符之间', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
}

// 表单引用
const formRef = ref()

// 提交逻辑
const onSubmit = async () =>{
 const valid = await formRef.value.validate()
  if (valid) {
     //预校验
    await userUpdateInfoService(formModel.value)
    //更新仓库中的数据
    await getUser()
    ElMessage.success('修改成功')
  }
}
</script>

<template>
<page-container   title="基本资料">
    <!-- 表单部分 -->
     <el-form
    :model="formModel"
    :rules="formRules"
    ref="formRef"
    label-width="100px"
  >
    <!-- 登录名称（禁用） -->
    <el-form-item label="登录名称">
      <el-input v-model="formModel.username" disabled></el-input>
    </el-form-item>

    <!-- 用户昵称 -->
    <el-form-item label="用户昵称" prop="nickname">
      <el-input v-model="formModel.nickname" placeholder="请输入昵称" />
    </el-form-item>

    <!-- 用户邮箱 -->
    <el-form-item label="用户邮箱" prop="email">
      <el-input v-model="formModel.email" placeholder="请输入邮箱" />
    </el-form-item>

    <!-- 提交按钮 -->
    <el-form-item>
      <el-button type="primary" @click="onSubmit">提交修改</el-button>
    </el-form-item>
  </el-form>
</page-container>
</template>