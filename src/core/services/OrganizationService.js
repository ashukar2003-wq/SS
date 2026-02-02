export class OrganizationService {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }
  async fetchOrgHierarchy() {
    return await this.organizationRepository.getOrgHierarchy();
  }
}