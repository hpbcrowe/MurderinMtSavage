export class AncestorProfileCreate {
  spouseAncestorProfileIds?: number[];

  constructor(
    public ancestorProfileId: number,
    public firstName: string,
    public middleName?: string,
    public lastName?: string,
    public suffix?: string,
    public gender?: string,
    public birthDate?: string,
    public birthLocation?: string,
    public marriageDate?: string,
    public deathDate?: string,
    public deathLocation?: string,
    public biography?: string,
    public researchStatus?: string,
    public familyBranch?: string,
    public tags?: string,
    public confidenceLevel?: string,
    public profilePhotoId?: number,
    public husbandAncestorProfileId?: number,
    public wifeAncestorProfileId?: number,
    public childrenAncestorProfileIds: number[] = [],
    public fatherAncestorProfileId?: number,
    public motherAncestorProfileId?: number,
    public siblingAncestorProfileIds: number[] = [],
   
  ) {}
}