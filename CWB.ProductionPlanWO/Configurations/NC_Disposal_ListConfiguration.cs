using CWB.CommonUtils.Common.Configurations;
using CWB.ProductionPlanWO.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CWB.ProductionPlanWO.Configurations
{
    public class NC_Disposal_ListConfiguration : IEntityTypeConfiguration<NC_Disposal_List>
    {
        public void Configure(EntityTypeBuilder<NC_Disposal_List> builder)
        {
            builder
                .ToTable("NC_Disposal_List");
            builder
                .HasKey(b => b.Id);
            builder
                .Property(b => b.NC_Log_Id)
                .HasColumnName("NC_Log_Id");
            builder
                .Property(b => b.NC_Qnty)
                .HasColumnName("NC_Qnty");
            builder
                .Property(b => b.NC_Disp_Complete)
                .HasColumnName("NC_Disp_Complete").
                HasDefaultValue('N');
            builder
                .Property(b => b.Mc_Wait_List_Id)
                .HasColumnName("Mc_Wait_List_Id");
            builder
                .Property(b => b.NC_Decision)
                .HasColumnName("NC_Decision");
            builder
                .Property(b => b.Scrap_Qnty)
                .HasColumnName("Scrap_Qnty")
                .HasDefaultValue(0);
            builder
                .Property(b => b.Rwk_Qnty_Completed)
                .HasColumnName("Rwk_Qnty_Completed").
                HasDefaultValue(0);
            builder
                .Property(b => b.CompletionDate)
                .HasColumnName("CompletionDate");
            builder
                .Property(b => b.Scrap_Comment)
                .HasColumnName("Scrap_Comment");
            builder
                .Property(b => b.Rework_Comment)
                .HasColumnName("Rework_Comment");
           
            builder
                .Property(c => c.TenantId)
                .HasColumnName("TenantId")
                .IsRequired();
            builder.ConfigureBase();
            builder.HasIndex(c => c.TenantId).HasDatabaseName("NC_Disposal_List_TenantId");
        }
    }
}
