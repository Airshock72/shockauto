import * as PrivateApi from 'src/api/privateRequest'
import type { CreateApplicationData, CreateApplicationParams } from 'src/api/applications/types.ts'
import { parseCreateApplication } from 'src/api/applications/parsers.ts'

export const createApplication = async (params: CreateApplicationParams): Promise<CreateApplicationData> => {
  const response = await PrivateApi.post('/Application', params)
  return parseCreateApplication(response)
}
