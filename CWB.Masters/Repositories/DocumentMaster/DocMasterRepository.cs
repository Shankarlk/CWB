using CWB.CommonUtils.Common.Repositories;

using CWB.Masters.Domain.DocumentMaster;
using CWB.Masters.Infrastructure;

namespace CWB.Masters.Repositories.DocumentMaster
{
    public class DocMasterRepository:Repository<DocMaster>, IDocMasterRepository
    {
        public DocMasterRepository(MastersDbContext context) :base(context)
        { }
    }
}
