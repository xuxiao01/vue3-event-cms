import request from '@/utils/request'

export const userRegisterService=({username,password,repassword})=>{
return request.post('/api/reg',{username,password,repassword})
}


//登入接口
export const userLoginService=({username,password})=>{
return request.post('/api/login',{username,password})
}

// 获取用户基本信息
export const userGetInfoService=()=>  request.get('/my/userinfo')


//更新个人信息
export const userUpdateInfoService = ({ id, nickname, email }) =>
  request.put('/my/userinfo', { id, nickname, email })


//上传头像
export const userUploadAvatarService = (avatar) => request.patch('/my/update/avatar', { avatar })

//重置密码
export const userUpdatePassService = ({ old_pwd, new_pwd, re_pwd }) =>
  request.patch('/my/updatepwd', { old_pwd, new_pwd, re_pwd })