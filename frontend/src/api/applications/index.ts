import * as PrivateApi from 'src/api/privateRequest'
import type { ApplicationsData, CreateApplicationData, CreateApplicationParams } from 'src/api/applications/types.ts'
import { parseApplications, parseCreateApplication } from 'src/api/applications/parsers.ts'

export const getApplications = async (): Promise<ApplicationsData> => {
  const response = await PrivateApi.get('/Application')
  return parseApplications(response)
}

export const createApplication = async (params: CreateApplicationParams): Promise<CreateApplicationData> => {
  const response = await PrivateApi.post('/Application', params)
  return parseCreateApplication(response)
}
