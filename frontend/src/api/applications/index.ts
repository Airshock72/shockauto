import * as PrivateApi from 'src/api/privateRequest'
import type { GlobalResponse, GUID } from 'src/api/types/apiGlobalTypes.ts'
import type {
  ApplicationDetailsData,
  ApplicationsData,
  ApplicationStatusCountsData,
  ChangeApplicationFavouriteParams,
  ChangeApplicationStatusParams,
  CreateApplicationData,
  CreateApplicationParams,
  FavouriteApplicationsData,
  GetApplicationsParams,
  UpdateApplicationParams
} from 'src/api/applications/types.ts'
import { parseApplication, parseApplications, parseApplicationStatusCounts, parseCreateApplication, parseFavouriteApplications } from 'src/api/applications/parsers.ts'

export const getApplications = async (params: GetApplicationsParams): Promise<ApplicationsData> => {
  const response = await PrivateApi.get('/Application', params)
  return parseApplications(response)
}

export const getApplication = async (id: GUID): Promise<ApplicationDetailsData> => {
  const response = await PrivateApi.get(`/Application/${encodeURIComponent(id)}`)
  return parseApplication(response)
}

export const getApplicationStatusCounts = async (): Promise<ApplicationStatusCountsData> => {
  const response = await PrivateApi.get('/Application/GetCounts')
  return parseApplicationStatusCounts(response)
}

export const createApplication = async (params: CreateApplicationParams): Promise<CreateApplicationData> => {
  const response = await PrivateApi.post('/Application', params)
  return parseCreateApplication(response)
}

export const updateApplication = (params: UpdateApplicationParams): Promise<GlobalResponse> => {
  return PrivateApi.put('/Application', params)
}

export const changeApplicationStatus = (params: ChangeApplicationStatusParams): Promise<GlobalResponse> => {
  return PrivateApi.put('/Application/ChangeStatus', params)
}

export const getFavouriteApplications = async (): Promise<FavouriteApplicationsData> => {
  const response = await PrivateApi.get('/Application/GetFavourites')
  return parseFavouriteApplications(response)
}

export const changeApplicationFavourite = (params: ChangeApplicationFavouriteParams): Promise<GlobalResponse> => {
  return PrivateApi.put('/Application/ChangeFavourite', params)
}
