export class OrganizationRepository {
  constructor(apiService) {
    this.apiService = apiService;
  }
  async getOrgHierarchy() {
    try {
      const data = await this.apiService.getOrgHierarchy().unwrap();
      return data;
    } catch (error) {
      throw {
        message: error?.message || 'Failed to fetch organization hierarchy',
        status: error?.status,
        data: error?.data || {},
      };
    }
  }
}