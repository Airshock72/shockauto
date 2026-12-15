import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApplicationsApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { isApplicationLimitReached } from 'src/modules/applications/helpers/myApplications.ts'
import { useApplicationCreateLauncherReducer } from 'src/modules/applications/store/applicationCreateLauncher.ts'
import type { ApplicationCreateLauncher } from 'src/modules/applications/types'

const createApplicationPath = '/applications/create'

const useApplicationCreateLauncher = (): ApplicationCreateLauncher => {
  const navigate = useNavigate()
  const [state, dispatch] = useApplicationCreateLauncherReducer()
  const { isChecking, isLimitAlertOpen } = state
  const isCheckingRef = useRef(false)

  const openCreate = async () => {
    if (isCheckingRef.current) return

    isCheckingRef.current = true
    dispatch({ type: 'SET_CHECKING', payload: true })
    const response = await ApplicationsApi.getApplicationStatusCounts()
    isCheckingRef.current = false
    dispatch({ type: 'SET_CHECKING', payload: false })
    if (response.status !== ResponseStatuses.SUCCESS) return

    if (isApplicationLimitReached(response.data)) {
      dispatch({ type: 'OPEN_LIMIT_ALERT' })
      return
    }

    navigate(createApplicationPath)
  }

  const closeLimitAlert = () => dispatch({ type: 'CLOSE_LIMIT_ALERT' })

  return { isChecking, isLimitAlertOpen, openCreate, closeLimitAlert }
}

export default useApplicationCreateLauncher
