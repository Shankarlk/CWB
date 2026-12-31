using CWB.CommonUtils.Common.Configurations;
using CWB.Masters.Domain.DocumentMaster;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CWB.Masters.Configurations.DocumentMaster
{
    public class DocumentMasterConfiguration: IEntityTypeConfiguration<DocMaster>
    {
        public void Configure(EntityTypeBuilder<DocMaster>builder)
        {
            builder
                .ToTable("DocMaster");
            builder
                .HasKey(s => s.Id);
            builder
                .Property(t => t.IM_Global_Upload)
                .HasColumnName("IM_Global_Upload");
            builder
                .Property(t => t.IM_Global_Approval)
                .HasColumnName("IM_Global_Approval");
            builder
               .Property(t => t.Rout_Global_Upload)
               .HasColumnName("Rout_Global_Upload");
            builder
              .Property(t => t.Rout_Global_Approval)
              .HasColumnName("Rout_Global_Approval");
            builder
                .Property(c => c.TenantId)
                .HasColumnName("TenantId");
            builder.ConfigureBase();
            builder.HasIndex(c => c.TenantId).HasDatabaseName("DocumnetMaster_TenantId");
        }

        }
    }

