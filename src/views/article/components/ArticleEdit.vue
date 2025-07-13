<script setup>
import {ref} from 'vue'
import ChannelSelect from './ChannelSelect.vue'

//文章封面图片上传 ui 样式
import { Plus } from '@element-plus/icons-vue'
//局部注册富文本编辑器
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

import { artPublishService,artGetDetailService,artEditService,artDelService } from '@/api/article';

//导入 baseURL
import { baseURL } from '@/utils/request'

//引入 axios
import axios from 'axios' 


//抽屉逻辑
const visibleDrawer = ref(false)

//组件对外暴露一个方法 open,基于 open 传来的参数,区分添加还是编辑
//open({})=>表单无需渲染,说明是添加
//open({})=>表达需要渲染,说明是编辑

const defaultForm = {
  title: '',
  cate_id: '',
  cover_img: '',
  content: '',
  state: ''
}
const formModel = ref({ ...defaultForm })


//图片上传相关逻辑
const imgUrl =ref('')
const onSelectFile=(uploadFile)=>{
    imgUrl.value=URL.createObjectURL(uploadFile.raw)
    formModel.value.cover_img = uploadFile.raw // ✅ 将图片原始文件存入
}

// 发布文章
const emit = defineEmits(['success'])
const onPublish = async (state) => {
  // 将已发布还是草稿状态，存入 state
  formModel.value.state = state

  // 转换 formData 数据
  const fd = new FormData()
  for (let key in formModel.value) {
    fd.append(key, formModel.value[key])
  }

  if (formModel.value.id) {
    console.log('编辑操作')
     await artEditService(fd)
    ElMessage.success('编辑成功')
    visibleDrawer.value = false
    emit('success', 'edit')

  } else {
    // 添加请求
    await artPublishService(fd)
    ElMessage.success('添加成功')
    visibleDrawer.value = false
    emit('success', 'add')
  }
}

// 将网络图片地址转换为File对象
async function imageUrlToFile(url, fileName) {
  try {
    // 第一步：使用axios获取网络图片数据
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const imageData = response.data;

    // 第二步：将图片数据转换为Blob对象
    const blob = new Blob([imageData], { type: response.headers['content-type'] });

    // 第三步：创建一个新的File对象
    const file = new File([blob], fileName, { type: blob.type });

    return file;
  } catch (error) {
    console.error('将图片转换为File对象时发生错误:', error);
    throw error;
  }
}

const open = async (row) => {
  visibleDrawer.value = true
  if (row.id) {
    console.log('编辑回显')
     const res = await artGetDetailService(row.id)
    formModel.value = res.data.data
    imgUrl.value = baseURL + formModel.value.cover_img
    // 提交给后台，需要的是 file 格式的，将网络图片，转成 file 格式
    // 网络图片转成 file 对象, 需要转换一下
    formModel.value.cover_img = await imageUrlToFile(imgUrl.value, formModel.value.cover_img)
  } 
  else {
    console.log('添加功能')
    //默认数据
    formModel.value = { ...defaultForm }
    //图片清空
    imgUrl.value = ''
    // 富文本编辑器中的方法,可以清空富文本
    editorRef.value.setHTML('')
  }
}



defineExpose({
    open
})
</script>

<template>
  <el-drawer
    v-model="visibleDrawer"
    :title="formModel.id ? '编辑文章' : '添加文章'"
    direction="rtl"
    size="50%"

  >
    <!-- 发表文章表单 -->
    <el-form :model="formModel" ref="formRef" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <channel-select
          v-model="formModel.cate_id"
           style=" width:100%" 
        ></channel-select>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img"> 
                <el-upload
            class="avatar-uploader"
            :show-file-list="false"             
            :auto-upload="false"
            :on-change="onSelectFile"    
            >
            <img v-if="imgUrl" :src="imgUrl" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
        
        </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
                <quill-editor
                    theme="snow"
                    v-model:content=" formModel.content"
                    contentType="html"
                >
                </quill-editor>

        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onPublish('已发布')">发布</el-button>
        <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>


<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}

.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 600px;
  }
}
 </style>