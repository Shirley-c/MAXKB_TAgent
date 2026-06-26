import type { User } from '@/api/type/user'

export const isFrontendOnlyDev = import.meta.env.DEV && import.meta.env.VITE_FRONTEND_ONLY_DEV === 'true'

export const frontendDevToken = 'frontend-dev-token'

export const getFrontendDevUser = (): User => ({
  id: 'frontend-dev-user',
  username: 'frontend-dev',
  nick_name: 'Frontend Dev',
  email: 'frontend-dev@local.maxkb',
  role: ['ADMIN', 'WORKSPACE_MANAGE/default', 'USER'],
  permissions: ['*'],
  is_edit_password: false,
  language: localStorage.getItem('MaxKB-locale') || 'zh-CN',
  workspace_list: [{ id: 'default', name: 'default' }],
  role_name: ['系统管理员'],
  source: 'LOCAL',
})

export const ensureFrontendDevToken = () => {
  if (!isFrontendOnlyDev) {
    return null
  }
  const token = localStorage.getItem('token') || frontendDevToken
  localStorage.setItem('token', token)
  localStorage.setItem('workspace_id', localStorage.getItem('workspace_id') || 'default')
  return token
}
