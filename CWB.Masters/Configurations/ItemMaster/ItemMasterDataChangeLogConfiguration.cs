using CWB.Masters.Domain.ItemMaster;
using CWB.CommonUtils.Common.Configurations;
using Microsoft.EntityFrameworkCore;
//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CWB.Masters.Configurations.ItemMaster
{
     public class ItemMasterDataChangeLogConfiguration: IEntityTypeConfiguration<Domain.ItemMaster.ItemMasterDataChangeLog>
    {
        public void Configure(EntityTypeBuilder<ItemMasterDataChangeLog> builder)
        {
            builder
                .ToTable("ItemMasterDataChangeLog");
            builder
                .HasKey(s => s.Id);
            builder
                .Property(t => t.Changed_by)
                .HasColumnName("Changed_by");
            builder
                .Property(t => t.ChangedDate)
                .HasColumnName("ChangedDate");
            builder
               .Property(t => t.FieldName)
               .HasColumnName("FieldName");
            builder
               .Property(t => t.PreviousValues)
               .HasColumnName("PreviousValues");
            builder
              .Property(t => t.ReasonForChange)
              .HasColumnName("ReasonForChange");
            builder
              .Property(t => t.Approved_by)
              .HasColumnName("Approved_by");
            builder
             .Property(t => t.ApproverComment)
             .HasColumnName("ApproverComment");
            builder
                .Property(c => c.TenantId)
                .HasColumnName("TenantId");
            builder.ConfigureBase();
            builder.HasIndex(c => c.TenantId).HasDatabaseName("ItemMasterDataChangeLog_TenantId");


        }
    }
}
