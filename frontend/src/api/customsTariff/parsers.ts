import type { GlobalResponse } from 'src/api/types/apiGlobalTypes.ts'
import type { CustomsTariffData, CustomsTariffResponse } from 'src/api/customsTariff/types.ts'
import { throwException } from 'src/core/helpers'

export const parseCustomsTariff = (response: GlobalResponse): CustomsTariffData => {
  if (!response.content) return { data: null, status: response.status }
  const content = response.content as CustomsTariffResponse
  try {
    return {
      data: {
        validFrom: content.validFrom ?? '',
        excise: {
          baseRate: content.excise.baseRate,
          agedRate: content.excise.agedRate,
          baseRateMaxAge: content.excise.baseRateMaxAge,
          classicMinAge: content.excise.classicMinAge,
          classicRate: content.excise.classicRate,
          hybridRateFactor: content.excise.hybridRateFactor,
          hybridMaxAge: content.excise.hybridMaxAge,
          rightHandFactor: content.excise.rightHandFactor,
          electricRightHandAmount: content.excise.electricRightHandAmount
        },
        importDuty: {
          baseRate: content.importDuty.baseRate,
          ageRate: content.importDuty.ageRate
        },
        fees: {
          customsService: content.fees.customsService,
          registration: content.fees.registration,
          expertAssessment: content.fees.expertAssessment,
          customsDeclaration: content.fees.customsDeclaration,
          internalTransit: content.fees.internalTransit
        },
        registrationMultipliers: {
          single: content.registrationMultipliers.single,
          double: content.registrationMultipliers.double
        }
      },
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return { data: null, status: response.status }
  }
}
