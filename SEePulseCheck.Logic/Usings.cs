//@CodeCopy

#if IDINT_ON
global using IdType = System.Int32;
#elif IDLONG_ON
global using IdType = System.Int64;
#elif IDGUID_ON
global using IdType = System.Guid;
#else
global using IdType = System.Int32;
#endif
global using Common = SEePulseCheck.Common;
global using CommonEnums = SEePulseCheck.Common.Enums;
global using CommonContracts = SEePulseCheck.Common.Contracts;
global using CommonModels = SEePulseCheck.Common.Models;
global using CommonModules = SEePulseCheck.Common.Modules;
global using SEePulseCheck.Common.Extensions;
global using System.ComponentModel.DataAnnotations;
global using System.ComponentModel.DataAnnotations.Schema;
global using Microsoft.EntityFrameworkCore;
global using Validator = SEePulseCheck.Common.Modules.Validations.Validator;

