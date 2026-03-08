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
global using CommonModules = SEePulseCheck.Common.Modules;
global using SEePulseCheck.Common.Extensions;
global using CommonStaticLiterals = SEePulseCheck.Common.StaticLiterals;
global using TemplatePath = SEePulseCheck.Common.Modules.Template.TemplatePath;
