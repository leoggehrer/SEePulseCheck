//@CodeCopy
#if ACCOUNT_ON
namespace SEePulseCheck.WebApi.Contracts
{
    partial interface IContextAccessor
    {
        string SessionToken { set; }
    }
}
#endif
