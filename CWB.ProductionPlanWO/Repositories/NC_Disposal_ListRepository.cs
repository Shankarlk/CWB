using CWB.CommonUtils.Common.Repositories;
using CWB.ProductionPlanWO.Domain;
using CWB.ProductionPlanWO.Infrastructure;

namespace CWB.ProductionPlanWO.Repositories
{
    public class NC_Disposal_ListRepository: Repository<NC_Disposal_List>, INC_Disposal_ListRepository
    {
        public NC_Disposal_ListRepository(WODbContext context)
     : base(context)
        {

        }
    }
}
