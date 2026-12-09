import type { GlobalResponse } from 'src/api/types/apiGlobalTypes.ts'
import type { CreateApplicationData, CreatedApplication } from 'src/api/applications/types.ts'
import { errorObject, throwException } from 'src/core/helpers'

export const parseCreateApplication = (response: GlobalResponse): CreateApplicationData => {
  if (response.content === null) return { data: null, status: response.status }
  const application = response.content as CreatedApplication
  try {
    return {
      data: {
        id: application.id ?? ''
      },
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return errorObject
  }
}
