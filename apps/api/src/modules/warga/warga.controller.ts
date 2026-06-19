import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Param,
  Body,
  UseGuards,
  UseInterceptors,
  Request,
} from '@nestjs/common';
import { WargaService } from './warga.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/permissions.guard';
import { RequirePermission } from '../auth/permissions.decorator';
import { Audit } from '../audit-log/audit.decorator';
import { AuditInterceptor } from '../audit-log/audit.interceptor';

interface RequestWithUser {
  user: {
    id: string;
    tenantId: string;
  };
}

@UseGuards(JwtAuthGuard, PermissionsGuard)
@UseInterceptors(AuditInterceptor)
@Controller('warga')
export class WargaController {
  constructor(private readonly wargaService: WargaService) {}

  @Get()
  @RequirePermission('warga.read')
  async findAll(@Request() req: RequestWithUser) {
    return this.wargaService.findAll(req.user.tenantId);
  }

  @Post()
  @RequirePermission('warga.create')
  @Audit('TAMBAH_WARGA')
  async create(@Body() body: any, @Request() req: RequestWithUser) {
    return this.wargaService.create(body, req.user.tenantId);
  }

  @Put(':id')
  @RequirePermission('warga.update')
  @Audit('UBAH_WARGA')
  async update(
    @Param('id') id: string,
    @Body() body: any,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.update(id, body, req.user.tenantId);
  }

  @Delete(':id')
  @RequirePermission('warga.delete')
  @Audit('HAPUS_WARGA')
  async delete(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.wargaService.delete(id, req.user.tenantId);
  }

  @Patch(':id/toggle')
  @RequirePermission('warga.update')
  async toggleStatus(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.wargaService.toggleStatus(id, req.user.tenantId);
  }

  @Post('pembayaran/bulk-all')
  @RequirePermission('rekap-iuran.create')
  @Audit('CATAT_PEMBAYARAN_BULK_ALL')
  async recordBulkAllPayment(
    @Body() body: any,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.recordBulkAllPayment(
      body,
      req.user.id,
      req.user.tenantId,
    );
  }

  @Post('iuran/bulk')
  @RequirePermission('warga.update')
  @Audit('PETAKAN_IURAN_BULK')
  async assignIuranBulk(@Body() body: any, @Request() req: RequestWithUser) {
    return this.wargaService.assignIuranBulk(body, req.user.tenantId);
  }

  @Post(':wargaId/iuran')
  @RequirePermission('warga.update')
  async assignIuran(
    @Param('wargaId') wargaId: string,
    @Body() body: any,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.assignIuran(wargaId, body, req.user.tenantId);
  }

  @Delete(':wargaId/iuran/:jenisIuranId')
  @RequirePermission('warga.update')
  async unassignIuran(
    @Param('wargaId') wargaId: string,
    @Param('jenisIuranId') jenisIuranId: string,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.unassignIuran(
      wargaId,
      jenisIuranId,
      req.user.tenantId,
    );
  }

  @Get(':wargaId/iuran')
  @RequirePermission('warga.read')
  async getWargaIuran(
    @Param('wargaId') wargaId: string,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.getWargaIuran(wargaId, req.user.tenantId);
  }

  @Post(':wargaId/pembayaran')
  @RequirePermission('rekap-iuran.create')
  @Audit('CATAT_PEMBAYARAN')
  async recordPayment(
    @Param('wargaId') wargaId: string,
    @Body() body: any,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.recordPayment(
      wargaId,
      body,
      req.user.id,
      req.user.tenantId,
    );
  }

  @Post(':wargaId/pembayaran/bulk')
  @RequirePermission('rekap-iuran.create')
  @Audit('CATAT_PEMBAYARAN_BULK')
  async recordBulkPayment(
    @Param('wargaId') wargaId: string,
    @Body() body: any,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.recordBulkPayment(
      wargaId,
      body,
      req.user.id,
      req.user.tenantId,
    );
  }

  @Get('rekap-iuran/:year')
  @RequirePermission('rekap-iuran.read')
  async getRekapIuran(
    @Param('year') year: string,
    @Request() req: RequestWithUser,
  ) {
    return this.wargaService.getRekapIuran(
      parseInt(year, 10),
      req.user.tenantId,
    );
  }
}
